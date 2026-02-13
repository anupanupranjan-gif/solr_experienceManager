define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc service
   * @name c360App.graphService
   * @description
   * # graphService
   * Factory in the c360App.
   */
  angular.module('c360App.services.GraphService', [])
    .factory('GraphService', function () {
      var graphData = function(data,name){
        var obj = [{'key' : name,values : [],area:true}];
        for (var i = 0; i < data.labels.length; i++) {
          var obj1 ={
            'x' :  i,
            'label' :  data.labels[i],
            'y' : data.Values[i]
          };
          obj[0].values.push(obj1);
        }
        return obj;
      };

      var pieDataFromTable = function(data,label,value){
        var obj =[];
        for (var i = 0; i < data.length; i++) {
          var o = {
            'key': data[i][label],
            'y':data[i][value]
          };
          obj.push(o);
        }
        return obj;
      };
      var barDataFromTable = function(data,label,value){
        var obj =[];
        for (var i = 0; i < data.length; i++) {
          var o = [];
          o.push(i);
          o.push(data[i][value]);
          o.push(data[i][label]);
          obj.push(o);
        }
        return obj;
      };
      var stackedAreaDataFromTable = function(obj,data,keys){
        obj = angular.copy(obj);
        var x = new Date('2/9/2016');
        for (var i = 0; i < data.Values.length; i++) {
          var obj1 = data.Values[i];
          for (var j = 0; j < keys.length; j++) {
            var arr = [];
            var y = new Date();
            y.setDate(x.getDate()+i);
            arr.push(i);
            arr.push(obj1[keys[j]]);
            arr.push(data.labels[i]);
            obj[j].values.push(arr);
          }
        }
        return obj;
      };
      var funnelDataGeneric = function(obj,keys){
        var data = [];
        for (var i = 0; i < keys.length; i++) {
          if(obj[keys[i]]){
            var x = [];
            x[0] = keys[i];
            x[1] = obj[keys[i]];
            data.push(x);
          }
        }
        return data;
      };
      var donutDataGeneric = function(obj,keys,percentage){
        var data = [];
        var sum = 0;
        for (var i = 0; i < keys.length; i++) {
          var val= obj[keys[i]];
          sum+= val;
          var obj1 = {
            key : keys[i],
            y : val
          };
          data.push(obj1);
        }
        if(percentage) {
          data.push({
            key : '',
            y : (100 - sum)
          });
        }
        return data;
      };
      var sunBurstFromTable =function(data,label,value){
        var arr = [];
        for (var i = 0; i < data.length; i++) {
          var obj = {
            'name':data[i][label],
            'size':data[i][value]
          };
          arr.push(obj);
        }
        return arr;
      };
      // Public API here
      return {
        graphData : graphData,
        stackedAreaDataFromTable  : stackedAreaDataFromTable,
        sunBurstFromTable         : sunBurstFromTable,
        donutDataGeneric          : donutDataGeneric,
        funnelDataGeneric         : funnelDataGeneric,
        pieDataFromTable          : pieDataFromTable,
        barDataFromTable          : barDataFromTable
      };
    });
});
