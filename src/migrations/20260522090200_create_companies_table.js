exports.up = (pgm) => {
  pgm.createTable('companies', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('uuid_generate_v4()'),
    },
    name: {
      type: 'varchar(150)',
      notNull: true,
    },
    location: {
      type: 'varchar(150)',
      notNull: true,
    },
    description: {
      type: 'text',
      notNull: true,
    },
  });
};

exports.down = (pgm) => {
  pgm.dropTable('companies');
};
