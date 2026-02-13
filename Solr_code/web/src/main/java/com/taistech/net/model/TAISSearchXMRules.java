package com.taistech.net.model;

import java.sql.Timestamp;
import java.util.Calendar;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

import org.apache.commons.lang3.math.NumberUtils;

/**
 * The Class Roles.
 */
@Entity
@Table(name = "TAIS_SEARCH_XM_RULES")
public class TAISSearchXMRules implements Comparable<TAISSearchXMRules>{
	
	public TAISSearchXMRules() {
		super();
	}
	public TAISSearchXMRules(int ruleId, int accountId, String folderId, String rule,String createdBy,String creationDate,String ruleTrigger,boolean ruleState,String ruleStartTime,String ruleEndTime,String rulePriority) {
		super();
		this.ruleId = ruleId;
		this.accountId = accountId;
		this.folderId = folderId;
		this.rule = rule;
		this.createdBy = createdBy;
		this.creationDate = creationDate;
		this.ruleTrigger=ruleTrigger;
		this.ruleState=ruleState;
		this.ruleStartTime=ruleStartTime;
		this.ruleEndTime=ruleEndTime;
		this.rulePriority=rulePriority;
	}
	@Id
	@GeneratedValue(strategy=GenerationType.AUTO)
	@Column(name="rule_id", length=11)
	private int ruleId;
	@Column(name="account_id", length=11)
	private int accountId; 
	@Column(name="folder_id", length=20)
	private String folderId;
	@Column(name="rule", length=20)
	private String rule;
	@Column(name="created_by", length=20)
	private String createdBy;
	@Column(name="creation_date", length=100)
	private String creationDate;	
	@Column(name="rule_trigger", length=20)
	private String ruleTrigger;
	@Column(name="rule_state", length=20)
	private boolean ruleState;
	@Column(name="rule_start_time", length=100)
	private String  ruleStartTime;
	@Column(name="rule_end_time", length=100)
	private String  ruleEndTime;
	@Column(name="rule_priority", length=20)
	private String rulePriority;
	
	
	public int getRuleId() {
		return ruleId;
	}
	public void setRuleId(int ruleId) {
		this.ruleId = ruleId;
	}
	public int getAccountId() {
		return accountId;
	}
	public void setAccountId(int accountId) {
		this.accountId = accountId;
	}
	public String getFolderId() {
		return folderId;
	}
	public void setFolderId(String folderId) {
		this.folderId = folderId;
	}
	public String getRule() {
		return rule;
	}
	public void setRule(String rule) {
		this.rule = rule;
	}
	public String getCreatedBy() {
		return createdBy;
	}
	public void setCreatedBy(String createdBy) {
		this.createdBy = createdBy;
	}
	public String getRuleTrigger() {
		return ruleTrigger;
	}
	public void setRuleTrigger(String ruleTrigger) {
		this.ruleTrigger = ruleTrigger;
	}
	public boolean isRuleState() {
		return ruleState;
	}
	public void setRuleState(boolean ruleState) {
		this.ruleState = ruleState;
	}
	public String getRulePriority() {
		return rulePriority;
	}
	public void setRulePriority(String rulePriority) {
		this.rulePriority = rulePriority;
	}
	public String getCreationDate() {
		return creationDate;
	}
	public void setCreationDate(String creationDate) {
		this.creationDate = creationDate;
	}
	public String getRuleStartTime() {
		return ruleStartTime;
	}
	public void setRuleStartTime(String ruleStartTime) {
		this.ruleStartTime = ruleStartTime;
	}
	public String getRuleEndTime() {
		return ruleEndTime;
	}
	public void setRuleEndTime(String ruleEndTime) {
		this.ruleEndTime = ruleEndTime;
	}
	

	@Override
	public int compareTo(TAISSearchXMRules o) {
		
		int comparePriority =NumberUtils.toInt(((TAISSearchXMRules) o).getRulePriority());

		int currentPriority = NumberUtils.toInt(getRulePriority());
		//ascending order
		System.out.println("Compare.....");
		return currentPriority - comparePriority;
		//return 0;
	}
	
	@Override
	public String toString() {
		// TODO Auto-generated method stub
		return getRuleId()+" "+getRulePriority();
	}
}
