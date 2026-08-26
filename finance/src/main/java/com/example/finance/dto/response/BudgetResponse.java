package com.example.finance.dto.response;

import java.math.BigDecimal;

public record BudgetResponse(
        Long id,
        String category,
        BigDecimal monthlyLimit,
        BigDecimal spent,
        BigDecimal remaining,
        boolean overLimit
) {
}
