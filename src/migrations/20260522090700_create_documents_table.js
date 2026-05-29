exports.up = (pgm) => {
  pgm.createTable('documents', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('uuid_generate_v4()'),
    },
    filename: {
      type: 'varchar(255)',
      notNull: true,
    },
    path: {
      type: 'varchar(255)',
      notNull: true,
    },
    uploaded_at: {
      type: 'timestamp',
      notNull: true,
      default: pgm.func('now()'),
    },
  });
};

exports.down = (pgm) => {
  pgm.dropTable('documents');
};
