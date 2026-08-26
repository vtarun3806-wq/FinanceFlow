package com.example.finance.dto.request;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.LocalDate;

public record ExpenseRequest(
        @NotBlank(message = "Category is required")
        @Size(max = 60, message = "Category must be at most 60 characters")
        String category,

        @NotBlank(message = "Merchant is required")
        @Size(max = 160, message = "Merchant must be at most 160 characters")
        String merchant,

        @NotNull(message = "Amount is required")
        @DecimalMin(value = "0.01", message = "Amount must be greater than zero")
        @Digits(integer = 12, fraction = 2, message = "Amount must have at most 2 decimal places")
        BigDecimal amount,

        @NotNull(message = "Date is required")
        LocalDate date,

        @Size(max = 60, message = "Account must be at most 60 characters")
        String account,

        @Size(max = 500, message = "Description must be at most 500 characters")
        String description
) {
}
