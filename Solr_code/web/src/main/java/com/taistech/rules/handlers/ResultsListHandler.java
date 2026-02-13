package com.taistech.rules.handlers;


import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.apache.commons.lang3.math.NumberUtils;
import org.apache.solr.client.solrj.SolrQuery;
import org.apache.solr.client.solrj.SolrQuery.SortClause;
import org.apache.solr.client.solrj.response.QueryResponse;
import org.apache.solr.common.SolrDocument;
import org.apache.solr.common.SolrDocumentList;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.util.StringUtils;

import com.taistech.isolr.request.model.RequestInput;
import com.taistech.isolr.response.model.Records;
import com.taistech.isolr.response.model.RecordsList;
import com.taistech.isolr.response.model.ResponseItem;
import com.taistech.rules.handlers.config.ResultsListConfig;
import com.taistech.rules.json.model.FieldTypeValue;
import com.taistech.rules.json.model.ResultsList;

public class ResultsListHandler extends AbstractHandler{
	
	@Autowired
	private ResultsListConfig config;
	
	@Override
	public void preProcess(SolrQuery query){
		ResultsList rsConfig=this.getWidgetConfig().getResultsList();
		Map<String,List<String>> searchCollectionMap=new HashMap<String,List<String>>();
		if(config!=null){
			searchCollectionMap=config.getSearchCollectionMap();
			for(String filedName : config.getFieldList()){
				query.addField(filedName);
			}
		}
		RequestInput input= getManager().getRequestInput();
		String searchTerm=input.getSearchTerm();		
		String searchCollection=input.getSearchCollection();
		List<String> searchFieldList= new ArrayList<String>();
		if(rsConfig.getSearchFields()!=null) {
			String searchFl=rsConfig.getSearchFields().getValue();
			if(!("".equals(searchFl))) {
				String[] searchfiledArr = searchFl.split(",");
				for(String fld:searchfiledArr) {
					searchFieldList.add(fld);
				}
			}
		}
		String term="";
		if(searchCollection!=null){
			if(searchCollectionMap!=null || !searchCollectionMap.isEmpty()){
				Set keySet=searchCollectionMap.keySet();
				Iterator it=keySet.iterator();
				while(it.hasNext()){
					String collectionName=(String) it.next();
					if(collectionName.equalsIgnoreCase(searchCollection)){
						List fieldList=searchCollectionMap.get(collectionName);
						String[] fieldArray=((String) fieldList.get(0)).split(",");
						int maxRelPower=fieldArray.length+1;
						for(String field:fieldArray){
							term=term+" "+field+":^"+maxRelPower;
							maxRelPower--;
						}					
					}
				}
				query.set("qf", term.trim());				
			}
		}else if(searchFieldList!=null && searchFieldList.size()>0){
			int maxRelPower=searchFieldList.size()+1;
			for(String field: searchFieldList){
				term=term+" "+field+":^"+maxRelPower;
				maxRelPower--;
			}
			query.set("qf", term.trim());			
		}
		//Add Sorts
		String sorts = input.getSorts();
		if(StringUtils.isEmpty(sorts)){
			if(rsConfig.getSort()!=null) {
				sorts = rsConfig.getSort().getValue();
			}
		}
		if(!StringUtils.isEmpty(sorts)){
			List<SortClause> sortClauses = new ArrayList<SortClause>();
			if(sorts.contains(",")){
				String sortOptions[] =sorts.split(",");
				
				for(String sortoption : sortOptions){
					query.addSort(getSortClause(sortoption));
				//	sortClauses.add(getSortClause(sortoption));
				}
			}else if(sorts.contains(" ")){
				query.addSort(getSortClause(sorts));
			}
			
		}	
		List<String> boostedRecordList = new ArrayList<String>();
		if(rsConfig.getBoostedRecords()!=null) {
			String boostedRec = rsConfig.getBoostedRecords().getValue();
			if(!("".equals(boostedRec))) {
				String[] boostedRecArr = boostedRec.split(",");
				for(String rec:boostedRecArr) {
					boostedRecordList.add(rec);
				}
			}
		}
		String mQuery=searchTerm;
		if(boostedRecordList!=null && boostedRecordList.size()>0){
			int maxBoostPower=boostedRecordList.size();
			for(String boostedRecord: boostedRecordList){
				mQuery=mQuery+" "+"("+boostedRecord+")^"+maxBoostPower;
				maxBoostPower--;
			}
			query.setQuery(mQuery);
		}
		//Add Offset For Pagination
		String start = input.getOffset()+"";
		//System.out.println("Offset :"+start);
		if(StringUtils.isEmpty(start)){
			if(rsConfig.getStart()!=null) {
				if(!("".equals(rsConfig.getStart().getValue()))) 
					start = rsConfig.getStart().getValue();
			}
		}
		if(!StringUtils.isEmpty(start)){
			if(NumberUtils.isNumber(start)){
				query.setStart(NumberUtils.toInt(start));
			}
		}
		
		//Add Record Per page
		String rows = input.getRecordPerPage()+"";
		if(StringUtils.isEmpty(rows)){
			if(rsConfig.getRecordsPerPage()!=null) {
				if(!("".equals(rsConfig.getRecordsPerPage().getValue()))) 
					rows = rsConfig.getRecordsPerPage().getValue();
			}
		}
		if(!StringUtils.isEmpty(rows)){
			if(NumberUtils.isNumber(rows)){
				query.setRows(NumberUtils.toInt(rows));
			}
		}		
		System.out.println("final query        "+query);
		this.setHandlerQuery(query);
	}
	
	private SortClause getSortClause(String sort){
		
		SortClause clause = null;
		if(!StringUtils.isEmpty(sort)){
			if(sort.contains(" ")){
				clause = new SortClause(sort.split(" ")[0], sort.split(" ")[1]);
			}
		}
		
		return clause;
	}
	@Override
	public ResponseItem process(){
		RecordsList recordList = new RecordsList();
		List<Records> resultList=new ArrayList<Records>();
		QueryResponse response = getResponse();
		SolrDocumentList solrDocList=response.getResults();
		for(SolrDocument solrDocument:solrDocList){
			Map<String,Object> solrDocMap=solrDocument.getFieldValueMap();
			Map<String, Object> propmap = new HashMap<>();
			for(String str :solrDocMap.keySet()){
				propmap.put(str, solrDocument.getFieldValue(str));
			}
			Records record =new Records();
			record.setRecord(propmap);
			resultList.add(record);
		}
		//recordList.put("RecordsListObject",resultList);
		recordList.setResultsMapList(resultList);
		recordList.setTotalNumberOfResults(solrDocList.getNumFound());
		recordList.setOffset(solrDocList.getStart());
		//Map map = response.getSortValues();
//		solrDocList.sort(c);
		return recordList;
	}

}
