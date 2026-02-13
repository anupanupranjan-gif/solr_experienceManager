/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Directive: sunBurst', function () {

    // load the directive's module
    beforeEach(module('c360App.directives.SunBurst'));

    var element,
      scope;

    beforeEach(inject(function ($rootScope) {
      scope = $rootScope.$new();
    }));

    it('should make hidden element visible', inject(function ($compile) {
      element = angular.element('<sun-burst></sun-burst>');
      element = $compile(element)(scope);
      expect(element.text()).toBe('this is the sunBurst directive');
    }));
  });
});
