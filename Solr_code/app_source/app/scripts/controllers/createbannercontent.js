define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:CreateBannerContentCtrl
   * @description
   * # CreateBannerContentCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.CreateBannerContentCtrl', [])
    .controller('CreateBannerContentCtrl', ['$scope',function () {
      this.bannerTemplate = {
        'name' :'',
        'startDate' :'',
        'endDate' :'',
        'conditions':[
        ]
      };
      this.condition = {
        'banner': '',
        'clauses':[
          {'type':'','value':''}
        ]
      };
      this.clauseTypes = [
        {
          'notSelected':true,
          'label':'Gender',
          'value':'gender'
        },{
          'notSelected':true,
          'label':'Age Group',
          'value':'age-group'
        },{
          'notSelected':true,
          'label':'Region',
          'value':'region'
        },{
          'notSelected':true,
          'label':'Interested In',
          'value':'interests'
        }
      ];
      var that = this;
      this.addClause = function(condition){
        condition.clauses.push({'type':'','value':''});
      };
      this.removeClause = function(condition,index) {
        condition.clauses.splice(index,1);
      };
      this.addCondition = function(){
        var newCondition = angular.copy(that.condition);
        that.bannerTemplate.conditions.push(newCondition);
      };
      this.addCondition();
      this.removeCondition = function(index){
        that.bannerTemplate.conditions.splice(index, 1);
        console.log(JSON.stringify(that.bannerTemplate));
      };
    }]);
});
