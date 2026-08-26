package com.example.finance.repository;

import com.example.finance.entity.EmergencyFundContribution;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;

public interface EmergencyFundContributionRepository extends JpaRepository<EmergencyFundContribution, Long> {

    List<EmergencyFundContribution> findByUserIdOrderByDateDesc(Long userId);

    @Query("SELECT COALESCE(SUM(c.amount), 0) FROM EmergencyFundContribution c WHERE c.user.id = :userId")
    BigDecimal sumByUserId(@Param("userId") Long userId);
}
