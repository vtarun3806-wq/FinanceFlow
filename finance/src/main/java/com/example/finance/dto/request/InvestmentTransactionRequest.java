package com.example.finance.dto.request;

import com.example.finance.entity.enums.TransactionType;
import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.LocalDate;

public record InvestmentTransactionRequest(
        Long accountId,

        @NotNull(message = "Transaction type is required")
        TransactionType type,

        @NotBlank(message = "Symbol is required")
        @Size(max = 20, message = "Symbol must be at most 20 characters")
        String symbol,

        @DecimalMin(value = "0", message = "Shares cannot be negative")
        BigDecimal shares,

        @DecimalMin(value = "0", message = "Price cannot be negative")
        BigDecimal price,

        @NotNull(message = "Date is required")
        LocalDate date
) {
}
