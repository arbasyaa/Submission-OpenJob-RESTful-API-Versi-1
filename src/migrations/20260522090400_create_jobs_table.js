exports.up = (pgm) => {
  pgm.createTable('jobs', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('uuid_generate_v4()'),
    },
    company_id: {
      type: 'uuid',
      notNull: true,
      references: 'companies',
      onDelete: 'CASCADE',
    },
    category_id: {
      type: 'uuid',
      notNull: true,
      references: 'categories',
      onDelete: 'CASCADE',
    },
    title: {
      type: 'varchar(200)',
      notNull: true,
    },
    description: {
      type: 'text',
      notNull: true,
    },
    job_type: {
      type: 'varchar(50)',
      notNull: true,
    },
    experience_level: {
      type: 'varchar(50)',
      notNull: true,
    },
    location_type: {
      type: 'varchar(50)',
      notNull: true,
    },
    location_city: {
      type: 'varchar(100)',
      notNull: true,
    },
    salary_min: {
      type: 'int',
      notNull: true,
    },
    salary_max: {
      type: 'int',
      notNull: true,
    },
    is_salary_visible: {
      type: 'boolean',
      notNull: true,
      default: true,
    },
    status: {
      type: 'varchar(50)',
      notNull: true,
      default: 'open',
    },
  });
};

exports.down = (pgm) => {
  pgm.dropTable('jobs');
};
