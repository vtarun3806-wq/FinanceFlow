package com.example.finance.repository;

import com.example.finance.entity.Budget;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BudgetRepository extends JpaRepository<Budget, Long> {

    List<Budget> findByUserIdOrderByCategoryAsc(Long userId);

    Optional<Budget> findByUserIdAndCategory(Long userId, String category);

    boolean existsByUserIdAndCategory(Long userId, String category);
}
