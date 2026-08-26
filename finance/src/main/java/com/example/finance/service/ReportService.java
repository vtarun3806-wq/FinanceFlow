package com.example.finance.service;

import com.example.finance.dto.response.CategoryBreakdown;
import com.example.finance.dto.response.DashboardResponse;
import com.example.finance.dto.response.ReportResponse;
import com.example.finance.repository.*;
import com.example.finance.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final IncomeRepository incomeRepository;
    private final ExpenseRepository expenseRepository;
    private final BudgetRepository budgetRepository;
    private final EmergencyFundContributionRepository fundContributionRepository;
    private final InvestmentHoldingRepository holdingRepository;
    private final SecurityUtils securityUtils;

    @Transactional(readOnly = true)
    public ReportResponse generateReport(int months) {
        Long userId = securityUtils.currentUserId();
        if (months <= 0 || months > 60) {
            months = 12;
        }

        YearMonth current = YearMonth.now();
        YearMonth startMonth = current.minusMonths(months - 1L);
        LocalDate startDate = startMonth.atDay(1);
        LocalDate endDate = current.atEndOfMonth();

        BigDecimal totalIncome = incomeRepository.sumByUserAndDateBetween(userId, startDate, endDate);
        BigDecimal totalExpenses = expenseRepository.sumByUserAndDateBetween(userId, startDate, endDate);
        BigDecimal netSavings = totalIncome.subtract(totalExpenses);
        double savingsRate = totalIncome.signum() > 0
                ? netSavings.multiply(BigDecimal.valueOf(100)).divide(totalIncome, 2, RoundingMode.HALF_UP).doubleValue()
                : 0.0;

        List<CategoryBreakdown> expenseByCategory = expenseRepository.sumGroupedByCategory(userId, startDate, endDate)
                .stream()
                .map(row -> new CategoryBreakdown(row.getCategory(), row.getTotal()))
                .toList();

        List<ReportResponse.MonthlySnapshot> monthlySeries = buildMonthlySeries(userId, startMonth, months);
        BigDecimal currentNetWorth = computeNetWorth(userId);

        return new ReportResponse(
                totalIncome,
                totalExpenses,
                netSavings,
                savingsRate,
                securityUtils.currentUser().getMonthlyIncomeTarget(),
                startDate,
                endDate,
                expenseByCategory,
                monthlySeries,
                currentNetWorth
        );
    }

    @Transactional(readOnly = true)
    public DashboardResponse dashboard() {
        Long userId = securityUtils.currentUserId();
        YearMonth current = YearMonth.now();
        LocalDate start = current.atDay(1);
        LocalDate end = current.atEndOfMonth();

        BigDecimal monthIncome = incomeRepository.sumByUserAndDateBetween(userId, start, end);
        BigDecimal monthExpenses = expenseRepository.sumByUserAndDateBetween(userId, start, end);
        BigDecimal net = monthIncome.subtract(monthExpenses);
        double savingsRate = monthIncome.signum() > 0
                ? net.multiply(BigDecimal.valueOf(100)).divide(monthIncome, 2, RoundingMode.HALF_UP).doubleValue()
                : 0.0;

        BigDecimal totalBalance = computeNetWorth(userId);
        BigDecimal fundPercentage = computeFundPercentage(userId);

        List<CategoryBreakdown> expenseByCategory = expenseRepository.sumGroupedByCategory(userId, start, end)
                .stream()
                .map(row -> new CategoryBreakdown(row.getCategory(), row.getTotal()))
                .toList();

        List<com.example.finance.dto.response.BudgetResponse> budgets = budgetRepository.findByUserIdOrderByCategoryAsc(userId)
                .stream()
                .map(budget -> {
                    BigDecimal spent = expenseRepository.sumByUserAndCategoryAndDateBetween(userId, budget.getCategory(), start, end);
                    BigDecimal remaining = budget.getMonthlyLimit().subtract(spent);
                    return new com.example.finance.dto.response.BudgetResponse(
                            budget.getId(),
                            budget.getCategory(),
                            budget.getMonthlyLimit(),
                            spent,
                            remaining,
                            spent.compareTo(budget.getMonthlyLimit()) > 0
                    );
                })
                .toList();

        return new DashboardResponse(monthIncome, monthExpenses, net, savingsRate, totalBalance, budgets, fundPercentage, expenseByCategory);
    }

    private List<ReportResponse.MonthlySnapshot> buildMonthlySeries(Long userId, YearMonth startMonth, int months) {
        List<ReportResponse.MonthlySnapshot> series = new ArrayList<>();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM");
        for (int i = 0; i < months; i++) {
            YearMonth month = startMonth.plusMonths(i);
            LocalDate first = month.atDay(1);
            LocalDate last = month.atEndOfMonth();
            BigDecimal income = incomeRepository.sumByUserAndDateBetween(userId, first, last);
            BigDecimal expenses = expenseRepository.sumByUserAndDateBetween(userId, first, last);
            BigDecimal savings = income.subtract(expenses);
            series.add(new ReportResponse.MonthlySnapshot(month.format(formatter), income, expenses, savings));
        }
        return series;
    }

    private BigDecimal computeNetWorth(Long userId) {
        BigDecimal income = getOrZero(incomeRepository.sumByUserId(userId));
        BigDecimal expenses = getOrZero(expenseRepository.sumByUserId(userId));
        BigDecimal fund = getOrZero(fundContributionRepository.sumByUserId(userId));

        // Use the correct repository method
        BigDecimal investments = holdingRepository.findByUserIdOrderBySymbolAsc(userId).stream()
                .map(holding -> holding.getShares().multiply(holding.getPrice()))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return income.subtract(expenses).add(fund).add(investments);
    }

    private BigDecimal getOrZero(BigDecimal value) {
        return value != null ? value : BigDecimal.ZERO;
    }
    private BigDecimal computeFundPercentage(Long userId) {
        BigDecimal saved = fundContributionRepository.sumByUserId(userId);
        BigDecimal target = BigDecimal.valueOf(20000);
        return target.signum() > 0
                ? saved.multiply(BigDecimal.valueOf(100)).divide(target, 2, RoundingMode.HALF_UP)
                : BigDecimal.ZERO;
    }
}
