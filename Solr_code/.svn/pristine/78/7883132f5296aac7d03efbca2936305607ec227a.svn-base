package com.taistech.isolr.solr.connection;

import org.apache.solr.client.solrj.impl.HttpSolrClient;
 

 
public final class SolrServerConnection 

{
	
    static SolrServerConnection instance = new SolrServerConnection ();
    static HttpSolrClient client = null;
    
    public static HttpSolrClient getInstance(String host,String port,String appName)
    {    	
    	String searchreqUrl="http://"+host+":"+port+"/solr/"+appName;
    	if(client==null){
    		client =  new HttpSolrClient.Builder(searchreqUrl).build();
    	}
        return client;
    }
    
    private SolrServerConnection ()
    {
    }	    
}
