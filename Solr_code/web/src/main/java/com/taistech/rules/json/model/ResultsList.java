package com.taistech.rules.json.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public class ResultsList {

	private FieldTypeValue  recordsPerPage;
	private FieldTypeValue start;
	private FieldTypeValue sort;
	private FieldTypeValue boostedRecords;
	private FieldTypeValue searchFields;
	public FieldTypeValue getRecordsPerPage() {
		return recordsPerPage;
	}
	public void setRecordsPerPage(FieldTypeValue recordsPerPage) {
		this.recordsPerPage = recordsPerPage;
	}
	public FieldTypeValue getStart() {
		return start;
	}
	public void setStart(FieldTypeValue start) {
		this.start = start;
	}
	public FieldTypeValue getSort() {
		return sort;
	}
	public void setSort(FieldTypeValue sort) {
		this.sort = sort;
	}
	public FieldTypeValue getBoostedRecords() {
		return boostedRecords;
	}
	public void setBoostedRecords(FieldTypeValue boostedRecords) {
		this.boostedRecords = boostedRecords;
	}
	public FieldTypeValue getSearchFields() {
		return searchFields;
	}
	public void setSearchFields(FieldTypeValue searchFields) {
		this.searchFields = searchFields;
	}

}
