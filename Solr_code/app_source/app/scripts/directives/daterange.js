define(['angular','jquery','datepicker'], function (angular,$) {
  'use strict';

  /**
   * @ngdoc directive
   * @name c360App.directive:dateRange
   * @description
   * # dateRange
   */
  angular.module('c360App.directives.DateRange', ['ng-bootstrap-datepicker'])
    .directive('dateRange', ['$timeout','$filter',function($timeout,$filter){
      return {
        templateUrl: './views/directives/dateRange.html',
        restrict: 'E',
        scope: {
          range : '=',
          options : '='
        },
        link : function(scope,element){
          scope.dateDiff = 365;
          scope.calDateDiff =function(){
            var startDate = new Date(scope.range.startDate);
            var endDate = new Date(scope.range.endDate);
            scope.dateDiff = Math.ceil((endDate-startDate)/(24*60*60*1000));
            console.log(scope.dateDiff);
            scope.$apply();
            $timeout(function(){
              var lastOption = $(element).find('select > option:not(.ng-hide):last');
              lastOption.prop('selected',true);
              scope.range.frequency = lastOption.val();
            },10);
          };
          var startDate = element.find('.startdate'),endDate = element.find('.enddate');
          element.on('changeDate','.date-picker-input',function(e){
            if($(e.target).hasClass('startdate')){
              endDate.datepicker('setStartDate',e.date);
              scope.range.startDate = $filter('date')(new Date(scope.range.startDateStr),'yyyy-MM-dd');
            } else {
              startDate.datepicker('setEndDate',e.date);
              scope.range.endDate = $filter('date')(new Date(scope.range.endDateStr),'yyyy-MM-dd');
            }
            scope.calDateDiff();
          });
          element.on('load',function(){
            scope.calDateDiff();
          });
        }
      };
    }]);
});
