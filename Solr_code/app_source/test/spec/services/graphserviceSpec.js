/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Service: graphService', function () {

    // load the service's module
    beforeEach(module('c360App.services.GraphService'));

    // instantiate service
    var graphService;
    beforeEach(inject(function (_graphService_) {
      graphService = _graphService_;
    }));

    it('should do something', function () {
      expect(!!graphService).toBe(true);
    });

  });
});
