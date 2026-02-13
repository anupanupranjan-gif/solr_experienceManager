package com.taistech.rules.handlers.config;

import java.util.List;
import java.util.Map;

public class ResultsListConfig {
	
	private Map<String,List<String>> searchCollectionMap;

	private List<String> fieldList;

	public List<String> getFieldList() {
		return fieldList;
	}

	public void setFieldList(List<String> fieldList) {
		this.fieldList = fieldList;
	}

	public Map<String, List<String>> getSearchCollectionMap() {
		return searchCollectionMap;
	}

	public void setSearchCollectionMap(Map<String, List<String>> searchCollectionMap) {
		this.searchCollectionMap = searchCollectionMap;
	}

	
	
}
