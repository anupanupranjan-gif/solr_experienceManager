package com.taistech.rules.json.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public class TypeAhead {
	private boolean facetsRequired=true;
	private List<String> facetList;
	private boolean resultListRequired=true;
	private String numberOfResults;
	private String sort;
	public List<String> getFacetList() {
		return facetList;
	}
	public void setFacetList(List<String> facetList) {
		this.facetList = facetList;
	}
	public boolean isResultListRequired() {
		return resultListRequired;
	}
	public void setResultListRequired(boolean resultListRequired) {
		this.resultListRequired = resultListRequired;
	}
	public String getNumberOfResults() {
		return numberOfResults;
	}
	public void setNumberOfResults(String numberOfResults) {
		this.numberOfResults = numberOfResults;
	}
	public String getSort() {
		return sort;
	}
	public void setSort(String sort) {
		this.sort = sort;
	}
	public boolean isFacetsRequired() {
		return facetsRequired;
	}
	public void setFacetsRequired(boolean facetsRequired) {
		this.facetsRequired = facetsRequired;
	}
	
}
