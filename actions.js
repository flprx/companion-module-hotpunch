// Action definitions: each sends one OSC command to HotPunch. Break, sync and
// follow have a Mode option: Toggle (no argument, the default), On (1), Off (0).

const { IN } = require('./osc-addresses')
const { MODE_CHOICES, modeArgs } = require('./protocol')

const MODE_OPTION = {
	type: 'dropdown',
	id: 'mode',
	label: 'Mode',
	default: 'toggle',
	choices: MODE_CHOICES,
	tooltip:
		'On/Off set the state (sending it twice changes nothing). With HotPunch 0.5.0 or earlier On/Off rely on live feedback.',
}

function getActions(self) {
	const cmd = (address) => ({
		options: [],
		callback: () => self.send(address),
	})
	// field: the mirrored state flag of this command (see protocol.js modeArgs)
	const settable = (address, field) => ({
		options: [MODE_OPTION],
		callback: (action) => {
			const args = modeArgs(action.options.mode, self.state && self.state[field], self.lastHeartbeatTs, {
				proto: self.state ? self.state.proto : 0,
				protoTs: self.state ? self.state.protoTs : 0,
			})
			if (args) self.send(address, args)
		},
	})

	return {
		play: { name: 'Transport: Play', ...cmd(IN.Play) },
		stop: { name: 'Transport: Stop', ...cmd(IN.Stop) },
		transport_toggle: { name: 'Transport: Play/Stop toggle', ...cmd(IN.TransportToggle) },

		golive: {
			name: 'GO LIVE (arm-to-confirm)',
			description: 'First press arms (button shows armed), second press within the window confirms.',
			...cmd(IN.GoLive),
		},
		endlive: { name: 'END LIVE (to Standby)', ...cmd(IN.EndLive) },

		break_all: { name: 'Breakaway: ALL', ...settable(IN.BreakAll, 'break_all') },
		break_me1: { name: 'Breakaway: M/E 1', ...settable(IN.BreakMe1, 'break_me1') },
		break_me2: { name: 'Breakaway: M/E 2', ...settable(IN.BreakMe2, 'break_me2') },

		sync: { name: 'Sync (TC lock)', ...settable(IN.Sync, 'sync') },

		cue_next: { name: 'Cue: Next', ...cmd(IN.CueNext) },
		cue_prev: { name: 'Cue: Previous', ...cmd(IN.CuePrev) },
		// Maestro with two columns (HotPunch protocol level 3): GO of one M/E only
		cue_next_me1: { name: 'Maestro: GO M/E 1', ...cmd(IN.CueNextMe1) },
		cue_next_me2: { name: 'Maestro: GO M/E 2', ...cmd(IN.CueNextMe2) },

		follow: { name: 'Follow playhead', ...settable(IN.Follow, 'follow') },
	}
}

module.exports = { getActions }
