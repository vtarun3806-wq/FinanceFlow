package com.example.finance.dto.response;

import java.math.BigDecimal;
import java.time.LocalDate;

public record ReportResponse(
        BigDecimal totalIncome,
        BigDecimal totalExpenses,
        BigDecimal netSavings,
        double savingsRate,
        BigDecimal monthlyIncomeTarget,
        LocalDate startDate,
        LocalDate endDate,
        java.util.List<CategoryBreakdown> expenseByCategory,
        java.util.List<MonthlySnapshot> monthlySeries,
        BigDecimal currentNetWorth
) {

    public record MonthlySnapshot(
            String month,
            BigDecimal income,
            BigDecimal expenses,
            BigDecimal savings
    ) {
    }
}
