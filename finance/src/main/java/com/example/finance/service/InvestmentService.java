package com.example.finance.service;

import com.example.finance.dto.request.HoldingRequest;
import com.example.finance.dto.request.InvestmentAccountRequest;
import com.example.finance.dto.request.InvestmentTransactionRequest;
import com.example.finance.dto.response.HoldingResponse;
import com.example.finance.dto.response.InvestmentAccountResponse;
import com.example.finance.dto.response.InvestmentTransactionResponse;
import com.example.finance.entity.*;
import com.example.finance.entity.enums.TransactionType;
import com.example.finance.exception.BadRequestException;
import com.example.finance.exception.ResourceNotFoundException;
import com.example.finance.repository.InvestmentAccountRepository;
import com.example.finance.repository.InvestmentHoldingRepository;
import com.example.finance.repository.InvestmentTransactionRepository;
import com.example.finance.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class InvestmentService {

    private final InvestmentAccountRepository accountRepository;
    private final InvestmentHoldingRepository holdingRepository;
    private final InvestmentTransactionRepository transactionRepository;
    private final SecurityUtils securityUtils;

    @Transactional(readOnly = true)
    public List<InvestmentAccountResponse> getAllAccounts() {
        Long userId = securityUtils.currentUserId();
        return accountRepository.findByUserIdOrderByBalanceDesc(userId).stream()
                .map(this::toAccountResponse)
                .toList();
    }

    @Transactional
    public InvestmentAccountResponse createAccount(InvestmentAccountRequest request) {
        User user = securityUtils.currentUser();
        InvestmentAccount account = InvestmentAccount.builder()
                .user(user)
                .name(request.name().trim())
                .type(request.type().trim())
                .build();
        return toAccountResponse(accountRepository.save(account));
    }

    @Transactional
    public void deleteAccount(Long id) {
        InvestmentAccount account = findOwnedAccount(id);
        holdingRepository.findByAccountId(id).forEach(holdingRepository::delete);
        accountRepository.delete(account);
    }

    @Transactional(readOnly = true)
    public List<HoldingResponse> getAllHoldings() {
        Long userId = securityUtils.currentUserId();
        return holdingRepository.findByUserIdOrderBySymbolAsc(userId).stream()
                .map(this::toHoldingResponse)
                .toList();
    }

    @Transactional
    public HoldingResponse createHolding(HoldingRequest request) {
        User user = securityUtils.currentUser();
        InvestmentAccount account = findOwnedAccount(request.accountId());
        holdingRepository.findByUserIdAndSymbol(user.getId(), request.symbol().toUpperCase().trim())
                .ifPresent(h -> {
                    throw new BadRequestException("A holding for " + request.symbol() + " already exists");
                });
        InvestmentHolding holding = InvestmentHolding.builder()
                .user(user)
                .account(account)
                .symbol(request.symbol().toUpperCase().trim())
                .name(request.name().trim())
                .type(request.type().trim())
                .shares(request.shares())
                .price(request.price())
                .invested(request.invested())
                .build();
        return toHoldingResponse(holdingRepository.save(holding));
    }

    @Transactional
    public void deleteHolding(Long id) {
        InvestmentHolding holding = holdingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Holding", id));
        if (!holding.getUser().getId().equals(securityUtils.currentUserId())) {
            throw new ResourceNotFoundException("Holding", id);
        }
        holdingRepository.delete(holding);
    }

    @Transactional(readOnly = true)
    public List<InvestmentTransactionResponse> getAllTransactions() {
        Long userId = securityUtils.currentUserId();
        return transactionRepository.findByUserIdOrderByDateDesc(userId).stream()
                .map(this::toTransactionResponse)
                .toList();
    }

    @Transactional
    public InvestmentTransactionResponse recordTransaction(InvestmentTransactionRequest request) {
        User user = securityUtils.currentUser();
        BigDecimal shares = request.shares() != null ? request.shares() : BigDecimal.ZERO;
        BigDecimal price = request.price() != null ? request.price() : BigDecimal.ZERO;

        BigDecimal amount;
        if (request.type() == TransactionType.DIVIDEND) {
            if (price.signum() <= 0) {
                throw new BadRequestException("Dividend amount must be greater than zero");
            }
            amount = price;
        } else {
            if (shares.signum() <= 0 || price.signum() <= 0) {
                throw new BadRequestException("Shares and price must be greater than zero for buy/sell");
            }
            amount = shares.multiply(price).setScale(2, RoundingMode.HALF_UP);
        }

        InvestmentAccount account = request.accountId() != null ? findOwnedAccount(request.accountId()) : null;

        InvestmentTransaction transaction = InvestmentTransaction.builder()
                .user(user)
                .account(account)
                .type(request.type())
                .symbol(request.symbol().toUpperCase().trim())
                .shares(shares)
                .price(price)
                .amount(amount)
                .date(request.date() != null ? request.date() : LocalDate.now())
                .build();
        transactionRepository.save(transaction);

        applyToHolding(user, request.symbol().toUpperCase().trim(), request.type(), shares, price);
        return toTransactionResponse(transaction);
    }

    private void applyToHolding(User user, String symbol, TransactionType type, BigDecimal shares, BigDecimal price) {
        Optional<InvestmentHolding> existing = holdingRepository.findByUserIdAndSymbol(user.getId(), symbol);
        if (type == TransactionType.SELL) {
            InvestmentHolding holding = existing.orElseThrow(() -> new BadRequestException(
                    "Cannot sell " + symbol + " — no holding found"));
            BigDecimal newShares = holding.getShares().subtract(shares);
            if (newShares.signum() < 0) {
                throw new BadRequestException("Cannot sell more shares than owned for " + symbol);
            }
            if (newShares.signum() == 0) {
                holdingRepository.delete(holding);
                return;
            }
            holding.setShares(newShares);
            holdingRepository.save(holding);
            return;
        }

        if (existing.isPresent()) {
            InvestmentHolding holding = existing.get();
            BigDecimal totalValue = holding.getShares().multiply(holding.getPrice())
                    .add(shares.multiply(price));
            BigDecimal newShares = holding.getShares().add(shares);
            holding.setPrice(newShares.signum() == 0 ? BigDecimal.ZERO
                    : totalValue.divide(newShares, 4, RoundingMode.HALF_UP));
            holding.setShares(newShares);
            holding.setInvested(holding.getInvested().add(shares.multiply(price)));
            holdingRepository.save(holding);
        } else if (type == TransactionType.BUY) {
            InvestmentHolding holding = InvestmentHolding.builder()
                    .user(user)
                    .symbol(symbol)
                    .name(symbol)
                    .type("Investment")
                    .shares(shares)
                    .price(price)
                    .invested(shares.multiply(price))
                    .build();
            holdingRepository.save(holding);
        }
    }

    private InvestmentAccount findOwnedAccount(Long id) {
        InvestmentAccount account = accountRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Investment account", id));
        if (!account.getUser().getId().equals(securityUtils.currentUserId())) {
            throw new ResourceNotFoundException("Investment account", id);
        }
        return account;
    }

    private InvestmentAccountResponse toAccountResponse(InvestmentAccount account) {
        return new InvestmentAccountResponse(account.getId(), account.getName(), account.getType(), account.getBalance());
    }

    private HoldingResponse toHoldingResponse(InvestmentHolding holding) {
        BigDecimal value = holding.getShares().multiply(holding.getPrice()).setScale(2, RoundingMode.HALF_UP);
        BigDecimal gain = value.subtract(holding.getInvested());
        BigDecimal gainPct = holding.getInvested().signum() == 0 ? BigDecimal.ZERO
                : gain.multiply(BigDecimal.valueOf(100)).divide(holding.getInvested(), 2, RoundingMode.HALF_UP);
        return new HoldingResponse(
                holding.getId(),
                holding.getSymbol(),
                holding.getName(),
                holding.getType(),
                holding.getShares(),
                holding.getPrice(),
                holding.getInvested(),
                value,
                gain,
                gainPct
        );
    }

    private InvestmentTransactionResponse toTransactionResponse(InvestmentTransaction transaction) {
        return new InvestmentTransactionResponse(
                transaction.getId(),
                transaction.getType().name(),
                transaction.getSymbol(),
                transaction.getShares(),
                transaction.getPrice(),
                transaction.getAmount(),
                transaction.getDate()
        );
    }
}
