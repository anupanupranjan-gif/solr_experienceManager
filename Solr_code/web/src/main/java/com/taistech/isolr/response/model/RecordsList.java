package com.taistech.isolr.response.model;

import java.util.List;
import java.util.Map;

public class RecordsList extends ResponseItem {
	private List<Records> resultsMapList;
	private long totalNumberOfResults;
	private long offset;
	private String sortOptions;
	
	public List<Records> getResultsMapList() {
		return (List<Records>)get("recordsList");
	}
	public void setResultsMapList(List<Records> resultsMapList) {
		put("recordsList", resultsMapList);
	}
	public long getTotalNumberOfResults() {
		return (Long)get("totalNumberOfResults");
	}
	public void setTotalNumberOfResults(long totalNumberOfResults) {
		put("totalNumberOfResults", totalNumberOfResults);
		//this.totalNumberOfResults = totalNumberOfResults;
	}
	public long getOffset() {
		return (Long)get("offset");
	}
	public void setOffset(long offset) {
		put("offset", offset);
	}	
	
	public String getSortOptions() {
		return (String)get("sortOptions");
	}
	public void setSortOptions(String sortOptions) {
		put("sortOptions", sortOptions);
	}

}
