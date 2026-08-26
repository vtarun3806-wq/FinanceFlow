package com.example.finance.dto.response;

import java.math.BigDecimal;
import java.time.LocalDate;

public record IncomeResponse(
        Long id,
        String category,
        String source,
        BigDecimal amount,
        LocalDate date,
        String account,
        String description
) {
}
