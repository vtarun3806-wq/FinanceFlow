package com.example.finance.dto.response;

import java.math.BigDecimal;

public record HoldingResponse(
        Long id,
        String symbol,
        String name,
        String type,
        BigDecimal shares,
        BigDecimal price,
        BigDecimal invested,
        BigDecimal value,
        BigDecimal gain,
        BigDecimal gainPct
) {
}
