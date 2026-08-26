package com.example.finance.service;

import com.example.finance.dto.request.SavingsContributionRequest;
import com.example.finance.dto.request.SavingsGoalRequest;
import com.example.finance.dto.response.SavingsContributionResponse;
import com.example.finance.dto.response.SavingsGoalResponse;
import com.example.finance.entity.SavingsContribution;
import com.example.finance.entity.SavingsGoal;
import com.example.finance.entity.User;
import com.example.finance.exception.ResourceNotFoundException;
import com.example.finance.repository.SavingsContributionRepository;
import com.example.finance.repository.SavingsGoalRepository;
import com.example.finance.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SavingsGoalService {

    private final SavingsGoalRepository goalRepository;
    private final SavingsContributionRepository contributionRepository;
    private final SecurityUtils securityUtils;

    @Transactional(readOnly = true)
    public List<SavingsGoalResponse> getAll() {
        Long userId = securityUtils.currentUserId();
        return goalRepository.findByUserIdOrderByTargetDateAsc(userId).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public SavingsGoalResponse getById(Long id) {
        return toResponse(findOwned(id));
    }

    @Transactional
    public SavingsGoalResponse create(SavingsGoalRequest request) {
        User user = securityUtils.currentUser();
        SavingsGoal goal = SavingsGoal.builder()
                .user(user)
                .name(request.name().trim())
                .emoji(request.emoji() != null ? request.emoji() : "\uD83C\uDFAF")
                .targetAmount(request.targetAmount())
                .targetDate(request.targetDate())
                .monthlyContribution(request.monthlyContribution() != null ? request.monthlyContribution() : BigDecimal.ZERO)
                .color(request.color() != null ? request.color() : "#4f46e5")
                .build();
        return toResponse(goalRepository.save(goal));
    }

    @Transactional
    public SavingsGoalResponse update(Long id, SavingsGoalRequest request) {
        SavingsGoal goal = findOwned(id);
        goal.setName(request.name().trim());
        goal.setEmoji(request.emoji());
        goal.setTargetAmount(request.targetAmount());
        goal.setTargetDate(request.targetDate());
        goal.setMonthlyContribution(request.monthlyContribution() != null ? request.monthlyContribution() : BigDecimal.ZERO);
        goal.setColor(request.color());
        return toResponse(goalRepository.save(goal));
    }

    @Transactional
    public void delete(Long id) {
        goalRepository.delete(findOwned(id));
    }

    @Transactional
    public SavingsGoalResponse contribute(Long goalId, SavingsContributionRequest request) {
        SavingsGoal goal = findOwned(goalId);
        BigDecimal amount = request.amount();
        goal.setSavedAmount(goal.getSavedAmount().add(amount));
        goalRepository.save(goal);

        SavingsContribution contribution = SavingsContribution.builder()
                .user(goal.getUser())
                .goal(goal)
                .amount(amount)
                .date(request.date() != null ? request.date() : LocalDate.now())
                .build();
        contributionRepository.save(contribution);
        return toResponse(goal);
    }

    @Transactional(readOnly = true)
    public List<SavingsContributionResponse> getContributions(Long goalId) {
        findOwned(goalId);
        return contributionRepository.findByGoalIdOrderByDateDesc(goalId).stream()
                .map(this::toContributionResponse)
                .toList();
    }

    private SavingsGoal findOwned(Long id) {
        SavingsGoal goal = goalRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Savings goal", id));
        if (!goal.getUser().getId().equals(securityUtils.currentUserId())) {
            throw new ResourceNotFoundException("Savings goal", id);
        }
        return goal;
    }

    private SavingsGoalResponse toResponse(SavingsGoal goal) {
        double percentage = goal.getTargetAmount().signum() > 0
                ? goal.getSavedAmount().multiply(BigDecimal.valueOf(100))
                        .divide(goal.getTargetAmount(), 2, RoundingMode.HALF_UP).doubleValue()
                : 0.0;
        return new SavingsGoalResponse(
                goal.getId(),
                goal.getName(),
                goal.getEmoji(),
                goal.getTargetAmount(),
                goal.getSavedAmount(),
                goal.getTargetDate(),
                goal.getMonthlyContribution(),
                goal.getColor(),
                percentage,
                goal.getSavedAmount().compareTo(goal.getTargetAmount()) >= 0
        );
    }

    private SavingsContributionResponse toContributionResponse(SavingsContribution contribution) {
        return new SavingsContributionResponse(contribution.getId(), contribution.getAmount(), contribution.getDate());
    }
}
