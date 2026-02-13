package com.taistech.rules.json.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public class RootObject {

	private String ruleType;
	
	private ContentConfig configurations;
	
	public String getRuleType() {
		return ruleType;
	}

	public void setRuleType(String ruleType) {
		this.ruleType = ruleType;
	}

	public ContentConfig getConfigurations() {
		return configurations;
	}

	public void setConfigurations(ContentConfig configurations) {
		this.configurations = configurations;
	}

	
	@Override
	public String toString() {
		return ruleType+" "+ configurations;
	}
}
