package com.example.finance.service;

import com.example.finance.dto.request.ExpenseRequest;
import com.example.finance.dto.response.ExpenseResponse;
import com.example.finance.entity.Expense;
import com.example.finance.entity.User;
import com.example.finance.exception.ResourceNotFoundException;
import com.example.finance.repository.ExpenseRepository;
import com.example.finance.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final SecurityUtils securityUtils;

    @Transactional(readOnly = true)
    public List<ExpenseResponse> getAll() {
        Long userId = securityUtils.currentUserId();
        return expenseRepository.findByUserIdOrderByDateDesc(userId).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public ExpenseResponse getById(Long id) {
        return toResponse(findOwned(id));
    }

    @Transactional
    public ExpenseResponse create(ExpenseRequest request) {
        User user = securityUtils.currentUser();
        Expense expense = Expense.builder()
                .user(user)
                .category(request.category().trim())
                .merchant(request.merchant().trim())
                .amount(request.amount())
                .date(request.date())
                .account(request.account())
                .description(request.description())
                .build();
        return toResponse(expenseRepository.save(expense));
    }

    @Transactional
    public ExpenseResponse update(Long id, ExpenseRequest request) {
        Expense expense = findOwned(id);
        expense.setCategory(request.category().trim());
        expense.setMerchant(request.merchant().trim());
        expense.setAmount(request.amount());
        expense.setDate(request.date());
        expense.setAccount(request.account());
        expense.setDescription(request.description());
        return toResponse(expenseRepository.save(expense));
    }

    @Transactional
    public void delete(Long id) {
        expenseRepository.delete(findOwned(id));
    }

    private Expense findOwned(Long id) {
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Expense", id));
        if (!expense.getUser().getId().equals(securityUtils.currentUserId())) {
            throw new ResourceNotFoundException("Expense", id);
        }
        return expense;
    }

    private ExpenseResponse toResponse(Expense expense) {
        return new ExpenseResponse(
                expense.getId(),
                expense.getCategory(),
                expense.getMerchant(),
                expense.getAmount(),
                expense.getDate(),
                expense.getAccount(),
                expense.getDescription()
        );
    }
}
