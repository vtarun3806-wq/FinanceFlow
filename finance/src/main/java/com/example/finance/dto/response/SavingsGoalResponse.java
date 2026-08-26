package com.example.finance.dto.response;

import java.math.BigDecimal;
import java.time.LocalDate;

public record SavingsGoalResponse(
        Long id,
        String name,
        String emoji,
        BigDecimal targetAmount,
        BigDecimal savedAmount,
        LocalDate targetDate,
        BigDecimal monthlyContribution,
        String color,
        double percentage,
        boolean completed
) {
}
