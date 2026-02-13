define(['angular','d3'], function (angular,d3) {
  'use strict';

  /**
   * @ngdoc directive
   * @name c360App.directive:barGraph
   * @description
   * # barGraph
   */
  angular.module('c360App.directives.BarGraph', [])
    .directive('barGraph', function () {
      return {
        template: '<nvd3 options="graphOptions" data="graphData" api="api"></nvd3>',
        restrict: 'E',
        scope: {
          graphData: '=',
          graphOptions: '='
        },
        link: function postLink(scope) {
          var defaultOptions = {
            chart: {
              type: 'historicalBarChart',
              height: 450,
              margin: {
                top: 20,
                right: 20,
                bottom: 65,
                left: 50
              },
              x: function (d) {
                return d[0];
              },
              y: function (d) {
                return d[1];
              },
              showValues: true,
              valueFormat: function (d) {
                return d3.format(',.1f')(d);
              },
              duration: 100,
              xAxis: {
                axisLabel: 'X Axis',
                tickFormat: function (d) {
                  //return d3.time.format('%x')(new Date(d))
                  console.log(scope.graphData[0].values[d]);
                  return scope.graphData[0].values[d][2];
                },
                rotateLabels: 30,
                showMaxMin: false
              },
              yAxis: {
                axisLabel: 'Y Axis',
                axisLabelDistance: -10,
                tickFormat: function (d) {
                  return d3.format(',.1f')(d);
                },
                showMaxMin: false
              },
              tooltip: {
                keyFormatter: function (d) {
                  return scope.graphData[0].values[d][2];
                }
              },
              zoom: {
                enabled: false,
                scaleExtent: [1, 10],
                useFixedDomain: false,
                useNiceScale: false,
                horizontalOff: false,
                verticalOff: true,
                unzoomEventType: 'dblclick.zoom'
              }
            }
          };
          scope.graphOptions = scope.graphOptions || {};
          scope.graphOptions = angular.merge({}, defaultOptions, scope.graphOptions);
        }
      };
    });
});
