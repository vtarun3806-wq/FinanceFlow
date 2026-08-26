package com.example.finance.dto.request;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;

public record BudgetRequest(
        @NotBlank(message = "Category is required")
        @Size(max = 60, message = "Category must be at most 60 characters")
        String category,

        @NotNull(message = "Monthly limit is required")
        @DecimalMin(value = "0.01", message = "Monthly limit must be greater than zero")
        @Digits(integer = 12, fraction = 2, message = "Monthly limit must have at most 2 decimal places")
        BigDecimal monthlyLimit
) {
}
