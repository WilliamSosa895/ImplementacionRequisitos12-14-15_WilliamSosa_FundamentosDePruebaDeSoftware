const parseArgMap = (args) => {
  const map = {};

  for (let index = 0; index < args.length; index += 1) {
    const token = args[index];
    if (!token.startsWith('--')) {
      continue;
    }

    const key = token.slice(2);
    const value = args[index + 1];
    if (!value || value.startsWith('--')) {
      map[key] = true;
      continue;
    }

    map[key] = value;
    index += 1;
  }

  return map;
};

const parseCliArgs = (argv) => {
  const [rawDomain, action, ...rest] = argv;
  const domain = rawDomain === 'identity' ? 'verify' : rawDomain;
  return {
    domain,
    action,
    options: parseArgMap(rest)
  };
};

export { parseCliArgs };
