package com.example.finance.repository;

import com.example.finance.entity.SavingsContribution;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SavingsContributionRepository extends JpaRepository<SavingsContribution, Long> {

    List<SavingsContribution> findByGoalIdOrderByDateDesc(Long goalId);
}
