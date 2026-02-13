package com.taistech.rules.handlers;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.apache.commons.lang3.math.NumberUtils;
import org.apache.solr.client.solrj.SolrQuery;
import org.apache.solr.client.solrj.SolrQuery.SortClause;
import org.apache.solr.client.solrj.response.QueryResponse;
import org.apache.solr.common.SolrDocument;
import org.apache.solr.common.SolrDocumentList;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.util.StringUtils;

import com.taistech.isolr.response.model.RecommendationList;
import com.taistech.isolr.response.model.Records;
import com.taistech.isolr.response.model.ResponseItem;
import com.taistech.rules.handlers.config.RecommendationConfig;
import com.taistech.rules.json.model.Recommendation;

public class RecommendationHandler extends AbstractHandler{
	@Autowired
	private RecommendationConfig config;
	
	@Override
	public void preProcess(SolrQuery query){
		Recommendation recommendation=this.getWidgetConfig().getRecommendation();
		SolrQuery newQuery=new SolrQuery();
		if(config!=null){
			for(String filedName : config.getFieldList()){
				newQuery.addField(filedName);
			}
		}
		String sorts =  recommendation.getSort();
		if(!StringUtils.isEmpty(sorts)){
			List<SortClause> sortClauses = new ArrayList<SortClause>();
			if(sorts.contains(",")){
				String sortOptions[] =sorts.split(",");
				
				for(String sortoption : sortOptions){
					query.addSort(getSortClause(sortoption));
				//	sortClauses.add(getSortClause(sortoption));
				}
			}else{
				newQuery.addSort(getSortClause(sorts));
			}
			
		}		
		List<String> boostedRecordList = recommendation.getBoostedRecordIDs();
		String mQuery="*:*";
		if(boostedRecordList!=null && boostedRecordList.size()>0){
			int maxBoostPower=boostedRecordList.size()+10;
			for(String boostedRecord: boostedRecordList){
				mQuery=mQuery+" "+"("+boostedRecord+")^"+maxBoostPower;
				maxBoostPower--;
			}
		}
		newQuery.setQuery(mQuery);
		String filterQuery=recommendation.getFilter();
		newQuery.setFilterQueries(filterQuery);
		String rows = recommendation.getRecordsPerPage();
		if(!StringUtils.isEmpty(rows)){
			if(NumberUtils.isNumber(rows)){
				newQuery.setRows(NumberUtils.toInt(rows));
			}
		}
		newQuery.set("defType", "dismax");
		System.out.println("recommendation query        "+newQuery);
		this.setExecuteAlways(true);
		this.setHandlerQuery(newQuery);
	}
	
	@Override
	public ResponseItem process(){
		RecommendationList recordList = new RecommendationList();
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
		recordList.setResultsMapList(resultList);
		recordList.setTotalNumberOfResults(solrDocList.getNumFound());
		return recordList;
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
}
