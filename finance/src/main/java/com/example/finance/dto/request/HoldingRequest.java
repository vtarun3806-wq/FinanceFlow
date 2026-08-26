package com.example.finance.dto.request;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;

public record HoldingRequest(
        @NotNull(message = "Account id is required")
        Long accountId,

        @NotBlank(message = "Symbol is required")
        @Size(max = 20, message = "Symbol must be at most 20 characters")
        String symbol,

        @NotBlank(message = "Name is required")
        @Size(max = 120, message = "Name must be at most 120 characters")
        String name,

        @NotBlank(message = "Type is required")
        @Size(max = 40, message = "Type must be at most 40 characters")
        String type,

        @NotNull(message = "Shares is required")
        @DecimalMin(value = "0.00000001", message = "Shares must be greater than zero")
        BigDecimal shares,

        @NotNull(message = "Price is required")
        @DecimalMin(value = "0.0001", message = "Price must be greater than zero")
        BigDecimal price,

        @NotNull(message = "Invested amount is required")
        @DecimalMin(value = "0", message = "Invested amount cannot be negative")
        BigDecimal invested
) {
}
