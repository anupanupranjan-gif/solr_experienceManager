package com.taistech.isolr.index;

import java.io.IOException;

import org.apache.lucene.analysis.Tokenizer;
import org.apache.lucene.analysis.tokenattributes.CharTermAttribute;
import org.apache.lucene.analysis.tokenattributes.OffsetAttribute;
import org.apache.lucene.analysis.tokenattributes.PositionIncrementAttribute;
import org.apache.lucene.util.AttributeFactory;

public class HierarchyTokenizer extends Tokenizer{

	  private static final int DEFAULT_BUFFER_SIZE = 1024;
	  public static final char DEFAULT_DELIMITER = '/';
	  public static final int DEFAULT_SKIP = 0;

	  private final char delimiter;
	  private final char replacement;
	  private final int skip;

	  private final CharTermAttribute termAtt = addAttribute(CharTermAttribute.class);
	  private final OffsetAttribute offsetAtt = addAttribute(OffsetAttribute.class);
	  private final PositionIncrementAttribute posAtt = addAttribute(PositionIncrementAttribute.class);
	  private int startPosition = 0;
	  private int skipped = 0;
	  private boolean endDelimiter = false;
	  private StringBuilder resultToken;
	  
	  private int charsRead = 0;

	public HierarchyTokenizer() {
		    this( DEFAULT_BUFFER_SIZE, DEFAULT_DELIMITER, DEFAULT_DELIMITER, DEFAULT_SKIP);
		  }

		  public HierarchyTokenizer( int skip) {
		    this( DEFAULT_BUFFER_SIZE, DEFAULT_DELIMITER, DEFAULT_DELIMITER, skip);
		  }

		  public HierarchyTokenizer( int bufferSize, char delimiter) {
		    this( bufferSize, delimiter, delimiter, DEFAULT_SKIP);
		  }

		  public HierarchyTokenizer(char delimiter, char replacement) {
		    this(DEFAULT_BUFFER_SIZE, delimiter, replacement, DEFAULT_SKIP);
		  }

		  public HierarchyTokenizer(char delimiter, char replacement, int skip) {
		    this(DEFAULT_BUFFER_SIZE, delimiter, replacement, skip);
		  }

		  public HierarchyTokenizer(AttributeFactory factory, char delimiter, char replacement, int skip) {
		    this(factory, DEFAULT_BUFFER_SIZE, delimiter, replacement, skip);
		  }

		  public HierarchyTokenizer(int bufferSize, char delimiter, char replacement, int skip) {
		    this(DEFAULT_TOKEN_ATTRIBUTE_FACTORY, bufferSize, delimiter, replacement, skip);
		  }

		  public HierarchyTokenizer
		      (AttributeFactory factory, int bufferSize, char delimiter, char replacement, int skip) {
		    super(factory);
		    if (bufferSize < 0) {
		      throw new IllegalArgumentException("bufferSize cannot be negative");
		    }
		    if (skip < 0) {
		      throw new IllegalArgumentException("skip cannot be negative");
		    }
		    termAtt.resizeBuffer(bufferSize);

		    this.delimiter = delimiter;
		    this.replacement = replacement;
		    this.skip = skip;
		    resultToken = new StringBuilder(bufferSize);
		  }



		  @Override
		  public final boolean incrementToken() throws IOException {
			System.out.println("Calling incrementToken...."+resultToken);
			
		    clearAttributes();
		    
		    if(resultToken!=null && resultToken.length() != 0 ){
		    	String str[] =resultToken.toString().split("/");
		    	System.out.println("String.."+resultToken.toString().split("/")[0]);
		    	
		    	if(str.length==1){
		    		termAtt.append(2+"-");
		    	}
		    	else{
		    		termAtt.append((str.length+1)+"-");
		    	}
		    	String previousString = resultToken.toString();
		    			if(previousString.contains("-")){
		    				resultToken = new StringBuilder(previousString.substring(previousString.indexOf("-")+1));
		    			}
		    }else{
		    	termAtt.append(1+"-");
		    }


		    termAtt.append( resultToken );
		    if(resultToken.length() == 0){
		      posAtt.setPositionIncrement(1);
		    }
		    else{
		      posAtt.setPositionIncrement(0);
		    }
		    int length = 0;
		    boolean added = false;
		    if( endDelimiter ){
		      termAtt.append(replacement);
		      length++;
		      endDelimiter = false;
		      added = true;
		    }

		    while (true) {
		      int c = input.read();
		      System.out.println("Read Char"+(char)c);
		      if (c >= 0) {
		        charsRead++;
		      } else {
		        if( skipped > skip ) {
		          length += resultToken.length()+2;
		          termAtt.setLength(length);
		           offsetAtt.setOffset(correctOffset(startPosition), correctOffset(startPosition + length));
		          if( added ){
		            resultToken.setLength(0);
		            resultToken.append(termAtt.buffer(), 0, length);
		          }
		          return added;
		        }
		        else{
		          return false;
		        }
		      }
		      if( !added ){
		        added = true;
		        skipped++;
		        if( skipped > skip ){
		          termAtt.append(c == delimiter ? replacement : (char)c);
		          length++;
		        }
		        else {
		          startPosition++;
		        }
		      }
		      else {
		        if( c == delimiter ){
		          if( skipped > skip ){
		            endDelimiter = true;
		            break;
		          }
		          skipped++;
		          if( skipped > skip ){
		            termAtt.append(replacement);
		            length++;
		          }
		          else {
		            startPosition++;
		          }
		        }
		        else {
		          if( skipped > skip ){
		            termAtt.append((char)c);
		            length++;
		          }
		          else {
		            startPosition++;
		          }
		        }
		      }
		    }
		    length += resultToken.length()+2;
		    termAtt.setLength(length);
		    offsetAtt.setOffset(correctOffset(startPosition), correctOffset(startPosition+length));
		    resultToken.setLength(0);
		    resultToken.append(termAtt.buffer(), 0, length);
		    System.out.println(termAtt + "-----"+offsetAtt);
		    return true;
		  }

		  @Override
		  public final void end() throws IOException {
		    super.end();
		    System.out.println("Calling End....");
		    // set final offset
		    int finalOffset = correctOffset(charsRead);
		    offsetAtt.setOffset(finalOffset, finalOffset);
		  }

		  @Override
		  public void reset() throws IOException {
			  System.out.println("Calling Reset....");
		    super.reset();
		    resultToken.setLength(0);
		    charsRead = 0;
		    endDelimiter = false;
		    skipped = 0;
		    startPosition = 0;
		  }
}
