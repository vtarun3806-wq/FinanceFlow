package com.example.finance.dto.response;

import java.math.BigDecimal;

public record InvestmentAccountResponse(
        Long id,
        String name,
        String type,
        BigDecimal balance
) {
}
