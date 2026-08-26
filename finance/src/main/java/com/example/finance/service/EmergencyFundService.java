package com.example.finance.service;

import com.example.finance.dto.request.ContributionRequest;
import com.example.finance.dto.response.ContributionResponse;
import com.example.finance.dto.response.EmergencyFundResponse;
import com.example.finance.entity.EmergencyFundContribution;
import com.example.finance.entity.User;
import com.example.finance.exception.ResourceNotFoundException;
import com.example.finance.repository.EmergencyFundContributionRepository;
import com.example.finance.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EmergencyFundService {

    private final EmergencyFundContributionRepository contributionRepository;
    private final SecurityUtils securityUtils;

    @Value("${app.emergency-fund.target:20000}")
    private BigDecimal targetAmount;

    @Value("${app.emergency-fund.monthly-contribution:500}")
    private BigDecimal monthlyContribution;

    @Transactional(readOnly = true)
    public EmergencyFundResponse overview() {
        Long userId = securityUtils.currentUserId();
        BigDecimal saved = contributionRepository.sumByUserId(userId);
        List<ContributionResponse> contributions = contributionRepository.findByUserIdOrderByDateDesc(userId).stream()
                .map(this::toResponse)
                .toList();
        return build(saved, contributions);
    }

    @Transactional
    public EmergencyFundResponse contribute(ContributionRequest request) {
        User user = securityUtils.currentUser();
        EmergencyFundContribution contribution = EmergencyFundContribution.builder()
                .user(user)
                .amount(request.amount())
                .date(request.date() != null ? request.date() : LocalDate.now())
                .source(request.source())
                .build();
        contributionRepository.save(contribution);

        BigDecimal saved = contributionRepository.sumByUserId(user.getId());
        List<ContributionResponse> contributions = contributionRepository.findByUserIdOrderByDateDesc(user.getId()).stream()
                .map(this::toResponse)
                .toList();
        return build(saved, contributions);
    }

    @Transactional
    public void delete(Long id) {
        EmergencyFundContribution contribution = contributionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contribution", id));
        if (!contribution.getUser().getId().equals(securityUtils.currentUserId())) {
            throw new ResourceNotFoundException("Contribution", id);
        }
        contributionRepository.delete(contribution);
    }

    private EmergencyFundResponse build(BigDecimal saved, List<ContributionResponse> contributions) {
        BigDecimal remaining = targetAmount.subtract(saved).max(BigDecimal.ZERO);
        double percentage = targetAmount.signum() > 0
                ? saved.multiply(BigDecimal.valueOf(100)).divide(targetAmount, 2, RoundingMode.HALF_UP).doubleValue()
                : 0.0;
        return new EmergencyFundResponse(targetAmount, saved, monthlyContribution, remaining, percentage, contributions);
    }

    private ContributionResponse toResponse(EmergencyFundContribution contribution) {
        return new ContributionResponse(
                contribution.getId(),
                contribution.getAmount(),
                contribution.getDate(),
                contribution.getSource()
        );
    }
}
