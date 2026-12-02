/** Signal particle definitions for each simulator scenario. */
(function (app) {
    const colors = app.data.topology.config.colors;
    const flow = (pathId, color, intervalMs, speed, initialDelay = 0) => ({
        pathId,
        color,
        intervalMs,
        speed,
        initialDelay
    });

    app.data.scenarioFlows = {
        standby: [
            flow('link_cloud_router', '#0284c7', 2400, 1.2),
            flow('link_router_switch', colors.lan, 2400, 1.2, 500),
            flow('link_switch_ndp600', colors.lan, 3000, 1.0, 1000),
            flow('link_switch_nmp', colors.lan, 3000, 1.0, 1200),
            flow('link_switch_ndp200', colors.lan, 3000, 1.0, 1400),
            flow('link_switch_sl100', colors.lan, 3000, 1.0, 1600),
            flow('link_switch_nps150', colors.lan, 3000, 1.0, 1800),
            flow('link_switch_mbx_l', colors.lan, 3000, 1.0, 2000)
        ],
        cloud_control: [
            flow('link_console_cloud', colors.cloudControl, 1000, 2.0),
            flow('link_app_cloud', colors.cloudControl, 1200, 2.0),
            flow('link_cloud_router', colors.cloudControl, 800, 2.2, 300),
            flow('link_router_switch', colors.cloudControl, 800, 2.2, 500),
            flow('link_switch_ndp600', colors.cloudControl, 900, 2.0, 700),
            flow('link_switch_nmp', colors.cloudControl, 900, 2.0, 750),
            flow('link_switch_ndp200', colors.cloudControl, 900, 2.0, 800),
            flow('link_switch_sl100', colors.cloudControl, 900, 2.0, 850),
            flow('link_switch_nps150', colors.cloudControl, 900, 2.0, 900),
            flow('link_switch_mbx_l', colors.cloudControl, 900, 2.0, 950)
        ],
        emergency_alert: [
            flow('link_console_cloud', colors.cloudControl, 1600, 2.0),
            flow('link_app_cloud', colors.cloudControl, 1800, 2.0),
            flow('link_cloud_router', colors.cloudControl, 400, 3.0),
            flow('link_router_switch', colors.cloudControl, 400, 3.0, 100),
            flow('link_switch_ndp600', colors.cloudControl, 500, 3.2, 200),
            flow('link_switch_nmp', colors.cloudControl, 500, 3.2, 200),
            flow('link_switch_ndp200', colors.cloudControl, 500, 3.2, 200),
            flow('link_switch_sl100', colors.cloudControl, 500, 3.2, 200),
            flow('link_switch_nps150', colors.cloudControl, 500, 3.2, 200),
            flow('link_switch_mbx_l', colors.cloudControl, 500, 3.2, 200),
            flow('link_ndp600_ifp_a', colors.hdmi, 400, 3.5, 400),
            flow('link_nmp_ifp_b', colors.hdmi, 400, 3.5, 400),
            flow('link_ndp200_ifp_h', colors.hdmi, 400, 3.5, 400),
            flow('link_sl100_ifp_sl', colors.hdmi, 400, 3.5, 400),
            flow('link_nps150_disp_c', colors.hdmi, 400, 3.5, 400),
            flow('link_mbx_l_disp_l', colors.hdmi, 400, 3.5, 400)
        ],
        local_teaching: [
            flow('link_ndp600_lcs810', colors.usb, 1000, 0.5),
            flow('link_nps150_disp_c', colors.hdmi, 700, 2.2),
            flow('link_nps150_spk_c', colors.audio, 800, 2.0),
            flow('link_ndp600_ifp_a', colors.hdmi, 700, 2.2),
            flow('link_ndp600_spk_a', colors.audio, 800, 2.0),
            flow('link_nmp_ifp_b', colors.hdmi, 700, 2.2),
            flow('link_nmp_spk_b', colors.audio, 800, 2.0),
            flow('link_ndp200_ifp_h', colors.hdmi, 700, 2.2),
            flow('link_ndp200_spk_h', colors.audio, 800, 2.0),
            flow('link_sl100_ifp_sl', colors.hdmi, 700, 2.2),
            flow('link_sl100_spk_sl', colors.audio, 800, 2.0)
        ]
    };
})(window.QnexApp);
