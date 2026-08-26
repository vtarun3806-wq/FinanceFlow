package com.example.finance.dto.response;

import com.example.finance.entity.enums.Role;

import java.math.BigDecimal;
import java.time.Instant;

public record UserResponse(
        Long id,
        String firstName,
        String lastName,
        String email,
        Role role,
        String currency,
        BigDecimal monthlyIncomeTarget,
        Instant createdAt
) {
}
