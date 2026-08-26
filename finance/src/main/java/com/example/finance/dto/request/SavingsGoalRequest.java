package com.example.finance.dto.request;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.LocalDate;

public record SavingsGoalRequest(
        @NotBlank(message = "Goal name is required")
        @Size(max = 120, message = "Name must be at most 120 characters")
        String name,

        @Size(max = 16, message = "Emoji must be at most 16 characters")
        String emoji,

        @NotNull(message = "Target amount is required")
        @DecimalMin(value = "0.01", message = "Target amount must be greater than zero")
        @Digits(integer = 12, fraction = 2, message = "Target amount must have at most 2 decimal places")
        BigDecimal targetAmount,

        @NotNull(message = "Target date is required")
        LocalDate targetDate,

        @DecimalMin(value = "0", message = "Monthly contribution cannot be negative")
        @Digits(integer = 12, fraction = 2, message = "Monthly contribution must have at most 2 decimal places")
        BigDecimal monthlyContribution,

        @Size(max = 9, message = "Color must be at most 9 characters")
        String color
) {
}
