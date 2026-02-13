package com.taistech.rules.json.model;

import java.util.List;

public class Recommendation {
	private String recordsPerPage;
	private String sort;
	private List<String> boostedRecordIDs;
	private String filter;
	public String getRecordsPerPage() {
		return recordsPerPage;
	}
	public void setRecordsPerPage(String recordsPerPage) {
		this.recordsPerPage = recordsPerPage;
	}
	public String getSort() {
		return sort;
	}
	public void setSort(String sort) {
		this.sort = sort;
	}
	public List<String> getBoostedRecordIDs() {
		return boostedRecordIDs;
	}
	public void setBoostedRecordIDs(List<String> boostedRecordIDs) {
		this.boostedRecordIDs = boostedRecordIDs;
	}
	public String getFilter() {
		return filter;
	}
	public void setFilter(String filter) {
		this.filter = filter;
	}

}
