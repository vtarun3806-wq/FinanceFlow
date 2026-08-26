package com.example.finance.dto.response;

import java.math.BigDecimal;
import java.time.LocalDate;

public record InvestmentTransactionResponse(
        Long id,
        String type,
        String symbol,
        BigDecimal shares,
        BigDecimal price,
        BigDecimal amount,
        LocalDate date
) {
}
