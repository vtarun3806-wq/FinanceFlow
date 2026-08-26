package com.example.finance.service;

import com.example.finance.dto.request.IncomeRequest;
import com.example.finance.dto.response.IncomeResponse;
import com.example.finance.entity.Income;
import com.example.finance.entity.User;
import com.example.finance.exception.ResourceNotFoundException;
import com.example.finance.repository.IncomeRepository;
import com.example.finance.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class IncomeService {

    private final IncomeRepository incomeRepository;
    private final SecurityUtils securityUtils;

    @Transactional(readOnly = true)
    public List<IncomeResponse> getAll() {
        Long userId = securityUtils.currentUserId();
        return incomeRepository.findByUserIdOrderByDateDesc(userId).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public IncomeResponse getById(Long id) {
        return toResponse(findOwned(id));
    }

    @Transactional
    public IncomeResponse create(IncomeRequest request) {
        User user = securityUtils.currentUser();
        Income income = Income.builder()
                .user(user)
                .category(request.category().trim())
                .source(request.source().trim())
                .amount(request.amount())
                .date(request.date())
                .account(request.account())
                .description(request.description())
                .build();
        return toResponse(incomeRepository.save(income));
    }

    @Transactional
    public IncomeResponse update(Long id, IncomeRequest request) {
        Income income = findOwned(id);
        income.setCategory(request.category().trim());
        income.setSource(request.source().trim());
        income.setAmount(request.amount());
        income.setDate(request.date());
        income.setAccount(request.account());
        income.setDescription(request.description());
        return toResponse(incomeRepository.save(income));
    }

    @Transactional
    public void delete(Long id) {
        incomeRepository.delete(findOwned(id));
    }

    private Income findOwned(Long id) {
        Income income = incomeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Income", id));
        if (!income.getUser().getId().equals(securityUtils.currentUserId())) {
            throw new ResourceNotFoundException("Income", id);
        }
        return income;
    }

    private IncomeResponse toResponse(Income income) {
        return new IncomeResponse(
                income.getId(),
                income.getCategory(),
                income.getSource(),
                income.getAmount(),
                income.getDate(),
                income.getAccount(),
                income.getDescription()
        );
    }
}
