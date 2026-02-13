package com.taistech.isolr.response.model;

import java.util.List;

public class TypeAheadResponse extends ResponseItem {
	private List<Records> resultsMapList;
	private long totalNumberOfResults;
	private List<Facet> facets;

		public List<Facet> getFacets() {
			return (List<Facet>)get("facets") ;
		}

		public void setFacets(List<Facet> facets) {
			put("facets", facets);
			//this.facets = facets;
		}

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
}
