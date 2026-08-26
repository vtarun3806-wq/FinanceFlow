package com.example.finance.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record InvestmentAccountRequest(
        @NotBlank(message = "Account name is required")
        @Size(max = 100, message = "Name must be at most 100 characters")
        String name,

        @NotBlank(message = "Account type is required")
        @Size(max = 40, message = "Type must be at most 40 characters")
        String type
) {
}
