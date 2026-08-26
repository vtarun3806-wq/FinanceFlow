package com.example.finance.repository;

import com.example.finance.entity.InvestmentHolding;
import org.springframework.data.jpa.repository.JpaRepository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

public interface InvestmentHoldingRepository extends JpaRepository<InvestmentHolding, Long> {

    List<InvestmentHolding> findByUserIdOrderBySymbolAsc(Long userId);

    Optional<InvestmentHolding> findByIdAndUserId(Long id, Long userId);

    Optional<InvestmentHolding> findByUserIdAndSymbol(Long userId, String symbol);

    List<InvestmentHolding> findByAccountId(Long accountId);
}
