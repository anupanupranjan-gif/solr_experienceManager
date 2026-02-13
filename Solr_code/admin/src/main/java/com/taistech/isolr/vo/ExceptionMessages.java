package com.taistech.isolr.vo;

import java.text.MessageFormat;
import java.util.HashMap;
import java.util.Map;

public class ExceptionMessages {
	private Map<String, String> propAndErrorMsg;
	/**
	 * @return the isError
	 */
	public boolean isError() {
		if(propAndErrorMsg == null || propAndErrorMsg.size() == 0){
			return false;
		} 
		return true;
	}
	/**
	 * @return the propAndErrorMsg
	 */
	public Map<String, String> getPropAndErrorMsg() {
		return propAndErrorMsg;
	}
	/**
	 * @param propAndErrorMsg the propAndErrorMsg to set
	 */
	public void setPropAndErrorMsg(Map<String, String> propAndErrorMsg) {
		this.propAndErrorMsg = propAndErrorMsg;
	}
	
	public void addError(final String prop, final String message) {
		if(propAndErrorMsg == null)
			propAndErrorMsg = new HashMap<String, String>();
		propAndErrorMsg.put(prop, message);
	}
	
	public void addError(final String prop, final String msg, final Object...args ) {
		addError(prop, MessageFormat.format(msg, args));
	}
}
