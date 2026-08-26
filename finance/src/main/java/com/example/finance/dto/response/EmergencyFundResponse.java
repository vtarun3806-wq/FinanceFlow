package com.example.finance.dto.response;

import java.math.BigDecimal;
import java.util.List;

public record EmergencyFundResponse(
        BigDecimal targetAmount,
        BigDecimal savedAmount,
        BigDecimal monthlyContribution,
        BigDecimal remaining,
        double percentage,
        List<ContributionResponse> contributions
) {
}
