package com.example.finance.dto.response;

import java.math.BigDecimal;
import java.time.LocalDate;

public record ContributionResponse(
        Long id,
        BigDecimal amount,
        LocalDate date,
        String source
) {
}
