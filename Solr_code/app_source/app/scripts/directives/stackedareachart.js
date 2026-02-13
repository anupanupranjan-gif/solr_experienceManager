define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc directive
   * @name c360App.directive:stackedAreaChart
   * @description
   * # stackedAreaChart
   */
  angular.module('c360App.directives.StackedAreaChart', [])
    .directive('stackedAreaChart', function () {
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
              type: 'stackedAreaChart',
              height: 450,
              margin : {
                top: 20,
                right: 20,
                bottom: 100,
                left: 40
              },
              x: function(d){return d[0];},
              y: function(d){return d[1];},
              useVoronoi: false,
              clipEdge: true,
              useInteractiveGuideline: true,
              xAxis: {
                axisLabel : '',
                rotateLabels: 30,
                showMaxMin: false,
                tickFormat: function(d) {
                  return scope.graphData[0].values[d][2];
                }
              },
              yAxis: {

              },
              zoom: {
                enabled: false,
                scaleExtent: [1, 1],
                useFixedDomain: false,
                useNiceScale: false,
                horizontalOff: false,
                verticalOff: true,
                unzoomEventType: 'dblclick.zoom'
              }
            },
            'title': {
              'enable': true,
              'text': ''
            }
          };
          scope.graphOptions = scope.graphOptions || {};
          scope.graphOptions  = angular.merge({},defaultOptions,scope.graphOptions);
        }
      };
    });
});
