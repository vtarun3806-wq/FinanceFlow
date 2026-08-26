package com.example.finance.dto.response;

import java.math.BigDecimal;
import java.util.List;

public record DashboardResponse(
        BigDecimal monthIncome,
        BigDecimal monthExpenses,
        BigDecimal netSavings,
        double savingsRate,
        BigDecimal totalBalance,
        List<BudgetResponse> budgets,
        BigDecimal emergencyFundPercentage,
        List<CategoryBreakdown> expenseByCategory
) {
}
