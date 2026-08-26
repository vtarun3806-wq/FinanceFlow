package com.example.finance.dto.response;

import java.math.BigDecimal;
import java.time.LocalDate;

public record ExpenseResponse(
        Long id,
        String category,
        String merchant,
        BigDecimal amount,
        LocalDate date,
        String account,
        String description
) {
}
