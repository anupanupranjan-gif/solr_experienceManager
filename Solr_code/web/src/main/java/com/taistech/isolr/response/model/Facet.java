package com.taistech.isolr.response.model;

import java.util.List;
import java.util.Map;

public class Facet {

	private String facetName;
	
	
	private Map<String,Long> facetValues;

	public String getFacetName() {
		return facetName;
	}

	public void setFacetName(String facetName) {
		this.facetName = facetName;
	}

	public Map<String, Long> getFacetValues() {
		return facetValues;
	}

	public void setFacetValues(Map<String, Long> facetValues) {
		this.facetValues = facetValues;
	}

	@Override
	public String toString() {
		
		String values= facetName + facetValues;
		return values;
	}
	
}
