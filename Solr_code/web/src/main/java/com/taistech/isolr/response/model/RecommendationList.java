package com.taistech.isolr.response.model;

import java.util.List;

public class RecommendationList extends ResponseItem {
	private List<Records> resultsMapList;
	private long totalNumberOfResults;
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
	}
}
