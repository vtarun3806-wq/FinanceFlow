package com.example.finance.service;

import com.example.finance.dto.request.BudgetRequest;
import com.example.finance.dto.response.BudgetResponse;
import com.example.finance.entity.Budget;
import com.example.finance.entity.User;
import com.example.finance.exception.DuplicateResourceException;
import com.example.finance.exception.ResourceNotFoundException;
import com.example.finance.repository.BudgetRepository;
import com.example.finance.repository.ExpenseRepository;
import com.example.finance.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BudgetService {

    private final BudgetRepository budgetRepository;
    private final ExpenseRepository expenseRepository;
    private final SecurityUtils securityUtils;

    @Transactional(readOnly = true)
    public List<BudgetResponse> getAll() {
        Long userId = securityUtils.currentUserId();
        return budgetRepository.findByUserIdOrderByCategoryAsc(userId).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public BudgetResponse getById(Long id) {
        return toResponse(findOwned(id));
    }

    @Transactional
    public BudgetResponse create(BudgetRequest request) {
        User user = securityUtils.currentUser();
        String category = request.category().trim();
        if (budgetRepository.existsByUserIdAndCategory(user.getId(), category)) {
            throw new DuplicateResourceException("A budget for category " + category + " already exists");
        }
        Budget budget = Budget.builder()
                .user(user)
                .category(category)
                .monthlyLimit(request.monthlyLimit())
                .build();
        return toResponse(budgetRepository.save(budget));
    }

    @Transactional
    public BudgetResponse update(Long id, BudgetRequest request) {
        Budget budget = findOwned(id);
        budget.setCategory(request.category().trim());
        budget.setMonthlyLimit(request.monthlyLimit());
        return toResponse(budgetRepository.save(budget));
    }

    @Transactional
    public void delete(Long id) {
        budgetRepository.delete(findOwned(id));
    }

    private Budget findOwned(Long id) {
        Budget budget = budgetRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Budget", id));
        if (!budget.getUser().getId().equals(securityUtils.currentUserId())) {
            throw new ResourceNotFoundException("Budget", id);
        }
        return budget;
    }

    public BudgetResponse toResponse(Budget budget) {
        YearMonth current = YearMonth.now();
        BigDecimal spent = expenseRepository.sumByUserAndCategoryAndDateBetween(
                budget.getUser().getId(),
                budget.getCategory(),
                current.atDay(1),
                current.atEndOfMonth()
        );
        BigDecimal remaining = budget.getMonthlyLimit().subtract(spent);
        return new BudgetResponse(
                budget.getId(),
                budget.getCategory(),
                budget.getMonthlyLimit(),
                spent,
                remaining,
                spent.compareTo(budget.getMonthlyLimit()) > 0
        );
    }
}
