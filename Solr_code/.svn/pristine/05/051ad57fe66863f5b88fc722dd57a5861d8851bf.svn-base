package com.taistech.rules.handlers;

import java.io.IOException;

import org.apache.solr.client.solrj.SolrClient;
import org.apache.solr.client.solrj.SolrQuery;
import org.apache.solr.client.solrj.SolrServerException;
import org.apache.solr.client.solrj.response.QueryResponse;
import org.springframework.beans.factory.annotation.Autowired;

import com.taistech.isolr.response.model.ResponseItem;
import com.taistech.isolr.solr.config.SolrConfig;
import com.taistech.isolr.solr.connection.SolrServerConnection;
import com.taistech.isolr.v1.manager.RequestManager;
import com.taistech.rules.json.model.Widget;

public class AbstractHandler {
	
	@Autowired
	private SolrConfig solrConfig;
	
	public SolrConfig getSolrConfig() {
		return solrConfig;
	}

	public void setSolrConfig(SolrConfig solrConfig) {
		this.solrConfig = solrConfig;
	}

	private Widget widgetConfig;
	
	protected QueryResponse response;
	
	private SolrQuery handlerQuery;
	
	private boolean executeAlways = false;
	
	private RequestManager manager;
	
	
	public void preProcess(SolrQuery query){
		System.out.println("Pre Process");
	}
	
	public QueryResponse execute(SolrQuery query){
		
		if(manager.getQueryResponseMap().get(query)!=null){
			return manager.getQueryResponseMap().get(query);
		}
		
		SolrClient client = SolrServerConnection.getInstance(getSolrConfig().getHostName(),getSolrConfig().getPortNumber(),getSolrConfig().getApplicationName());
		
		try {
			QueryResponse response = client.query(query);
			manager.getQueryResponseMap().put(query,response);
			System.out.println("manager----"+manager);
			return response;
		} catch (SolrServerException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		} catch (IOException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		return null;
	}

	public ResponseItem process(){
		System.out.println("Post Process");
		return null;
	}
	public Widget getWidgetConfig() {
		return widgetConfig;
	}

	public void setWidgetConfig(Widget widgetConfig) {
		this.widgetConfig = widgetConfig;
	}

	public QueryResponse getResponse() {
		return execute(getHandlerQuery());
	}

	public void setResponse(QueryResponse response) {
		this.response = response;
	}

	public SolrQuery getHandlerQuery() {
		return handlerQuery;
	}

	public void setHandlerQuery(SolrQuery handlerQuery) {
		this.handlerQuery = handlerQuery;
	}

	public boolean isExecuteAlways() {
		return executeAlways;
	}

	public void setExecuteAlways(boolean executeAlways) {
		this.executeAlways = executeAlways;
	}

	public RequestManager getManager() {
		return manager;
	}

	public void setManager(RequestManager manager) {
		this.manager = manager;
	}

	

}
