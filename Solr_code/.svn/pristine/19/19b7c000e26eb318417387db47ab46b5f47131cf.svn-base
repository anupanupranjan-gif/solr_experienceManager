/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Directive: donutChart', function () {

    // load the directive's module
    beforeEach(module('c360App.directives.DonutChart'));

    var element,
      scope;

    beforeEach(inject(function ($rootScope) {
      scope = $rootScope.$new();
    }));

    it('should make hidden element visible', inject(function ($compile) {
      element = angular.element('<donut-chart></donut-chart>');
      element = $compile(element)(scope);
      expect(element.text()).toBe('this is the donutChart directive');
    }));
  });
});
