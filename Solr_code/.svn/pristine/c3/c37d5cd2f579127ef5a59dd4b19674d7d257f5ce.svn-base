define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc directive
   * @name c360App.directive:donutChart
   * @description
   * # donutChart
   */
  angular.module('c360App.directives.DonutChart', [])
    .directive('donutChart', function () {
      return {
        template: '<nvd3 options="graphOptions" data="graphData" api="api"></nvd3>',
        restrict: 'E',
        scope: {
          graphData : '=',
          graphOptions : '='
        },
        link: function postLink(scope) {
          var defaultOptions = {
            chart: {
              type: 'pieChart',
              height: 500,
              donut: true,
              x: function(d){return d.key;},
              y: function(d){return d.y;},
              showLabels: false,
              duration: 500,
              legend: {
                margin: {
                  top: 5,
                  right: 35,
                  bottom: 5,
                  left: 0
                }
              }
            }
          };
          scope.graphOptions = scope.graphOptions || {};
          scope.graphOptions  = angular.merge({},defaultOptions,scope.graphOptions);
        }
      };
    });
});
