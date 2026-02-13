package com.taistech.isolr.vo;

import java.util.HashMap;
import java.util.Map;

/**
 * @author Abhilash
 *
 */
public class ResponseVO extends ExceptionMessages {

	private boolean isSuccess;
	private Map<String, Object> data;

	/**
	 * @return the isSuccess
	 */
	public boolean isSuccess() {
		return isSuccess;
	}

	/**
	 * @return the data
	 */
	public Map<String, Object> getData() {
		return data;
	}

	public Object getData(String key) {
		if(data != null)
			return data.get(key);
		else 
			return null;
	}
	
	/**
	 * @param data the data to set
	 */
	public void setData(Map<String, Object> data) {
		this.data = data;
	}

	public void addData(final String key, final Object element) {
		if(data == null && element != null)
			data = new HashMap<String, Object>();
		data.put(key, element);
		setSuccess(true);
	}
	
	/**
	 * @param isSuccess the isSuccess to set
	 */
	public void setSuccess(boolean isSuccess) {
		this.isSuccess = isSuccess;
	}

}
